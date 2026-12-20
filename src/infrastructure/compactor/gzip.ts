import { gunzip, gzip } from 'zlib';
import { promisify } from 'util';
import { ILogger } from '@hostedenv/lib_node-logger';
import { ICompactor } from '../../domain/interfaces/ICompactor';

const gzipAsync = promisify(gzip);
const gunzipAsync = promisify(gunzip);
const maxDecompressedBytes = 1 << 20;

export class GzipCompactor implements ICompactor {
  public constructor(private readonly logger: ILogger) {}

  async compress(input: any): Promise<string> {
    this.logger.debug('compress being executed');
    const originalData = JSON.stringify(input);
    const originalSize = Buffer.byteLength(originalData, 'utf-8');
    const compressedData = await gzipAsync(Buffer.from(originalData, 'utf-8'));
    const compressedSize = compressedData.length;
    const compressionRate =
      originalSize === 0 ? 0 : (originalSize - compressedSize) / originalSize;

    this.logger.debug(
      `Compressed data from ${originalSize / 1024} to ${
        compressedSize / 1024
      } bytes (${(compressionRate * 100).toFixed(2)}%)`,
    );

    return compressedData.toString('base64');
  }

  async decompress(input: string): Promise<any> {
    const buffer = Buffer.from(input, 'base64');
    const decompressedData = await gunzipAsync(buffer, {
      maxOutputLength: maxDecompressedBytes,
    });
    return JSON.parse(decompressedData.toString('utf-8'));
  }
}
