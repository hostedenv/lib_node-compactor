export interface ICompactor {
  compress(input: any): Promise<string>;
  decompress(input: string): Promise<any>;
}
