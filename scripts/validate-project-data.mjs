import { readFile } from "node:fs/promises";
import { extname, resolve } from "node:path";
import { projects, validateProjectData } from "../src/data/projects.ts";

validateProjectData(projects);

const mediaPaths = new Set(
  projects.flatMap((project) => [
    ...(project.image ? [project.image] : []),
    ...(project.media?.map((media) => media.src) ?? []),
  ]),
);

const missingPaths = [];
const invalidMedia = [];

function inspectImage(buffer) {
  const isPng = buffer.length >= 24
    && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));

  if (isPng) {
    return {
      format: "png",
      width: buffer.readUInt32BE(16),
      height: buffer.readUInt32BE(20),
    };
  }

  const isJpeg = buffer.length >= 4 && buffer[0] === 0xff && buffer[1] === 0xd8;
  if (isJpeg) {
    const startOfFrameMarkers = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
    let offset = 2;

    while (offset + 8 < buffer.length) {
      if (buffer[offset] !== 0xff) {
        offset += 1;
        continue;
      }

      while (buffer[offset] === 0xff) {
        offset += 1;
      }

      const marker = buffer[offset];
      offset += 1;

      if (marker === 0xd8 || marker === 0xd9) {
        continue;
      }

      if (marker === 0xda || offset + 1 >= buffer.length) {
        break;
      }

      const segmentLength = buffer.readUInt16BE(offset);
      if (startOfFrameMarkers.has(marker) && segmentLength >= 7) {
        return {
          format: "jpg",
          width: buffer.readUInt16BE(offset + 5),
          height: buffer.readUInt16BE(offset + 3),
        };
      }

      offset += segmentLength;
    }

    return { format: "jpg", width: 0, height: 0 };
  }

  return { format: "unknown", width: 0, height: 0 };
}

for (const mediaPath of mediaPaths) {
  try {
    const buffer = await readFile(resolve(process.cwd(), "public", mediaPath.slice(1)));
    const image = inspectImage(buffer);
    const extension = extname(mediaPath).toLowerCase();
    const expectedFormat = extension === ".jpeg" || extension === ".jpg" ? "jpg" : extension.slice(1);

    if (image.format !== expectedFormat) {
      invalidMedia.push(`${mediaPath} uses a .${expectedFormat} extension but contains ${image.format} data.`);
    }

    if (image.width <= 0 || image.height <= 0) {
      invalidMedia.push(`${mediaPath} has unreadable intrinsic dimensions.`);
    }
  } catch {
    missingPaths.push(mediaPath);
  }
}

if (missingPaths.length > 0) {
  throw new Error(`Missing local project media:\n- ${missingPaths.join("\n- ")}`);
}

if (invalidMedia.length > 0) {
  throw new Error(`Invalid local project media:\n- ${invalidMedia.join("\n- ")}`);
}

console.log(`Validated ${projects.length} projects and ${mediaPaths.size} local media files.`);
