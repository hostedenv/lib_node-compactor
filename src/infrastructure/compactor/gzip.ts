import { Readable } from 'stream';
import { createGunzip, createGzip } from 'zlib';
import { ILogger } from '@hostedenv/lib_node-logger';
import { ICompactor } from '../../domain/interfaces/ICompactor';

export class GzipCompactor implements ICompactor {
  public constructor(private readonly logger: ILogger) {}

  async compress(input: any): Promise<string> {
    this.logger.debug('compress being executed');
    const originalData = JSON.stringify(input);
    const originalSize = Buffer.byteLength(originalData, 'utf-8');
    const stream = Readable.from(JSON.stringify(input));
    const gzip = createGzip();
    const compressedStream = stream.pipe(gzip);

    const compressedData = await new Promise<Buffer>((resolve, reject) => {
      const chunks: Buffer[] = [];
      compressedStream.on('data', (chunk: Buffer) => chunks.push(chunk));
      compressedStream.on('end', () => resolve(Buffer.concat(chunks)));
      compressedStream.on('error', reject);
    });

    const compressedSize = compressedData.length;
    const compressionRate = (originalSize - compressedSize) / originalSize;

    this.logger.debug(
      `Compressed data from ${originalSize / 1024} to ${
        compressedSize / 1024
      } bytes (${(compressionRate * 100).toFixed(2)}%)`,
    );

    return compressedData.toString('base64');
  }

  async decompress(input: string): Promise<any> {
    const gunzip = createGunzip();
    const buffer = Buffer.from(input, 'base64');
    const compressedStream = Readable.from(buffer);

    const decompressedStream = compressedStream.pipe(gunzip);
    const decompressedData = await new Promise<Buffer>((resolve, reject) => {
      const chunks: Buffer[] = [];
      decompressedStream.on('data', (chunk: Buffer) => chunks.push(chunk));
      decompressedStream.on('end', () => resolve(Buffer.concat(chunks)));
      decompressedStream.on('error', reject);
    });
    const decompressedString = decompressedData.toString('utf-8');
    return JSON.parse(decompressedString);
  }
}
