import fs from 'fs';
import path from 'path';

export abstract class BaseService {
  private static readonly serviceImplementationPattern = "Impl";

  static getInterface(): string {
    return this.name.replace(this.serviceImplementationPattern, "");
  }

  async fetchData<T>(fileName: string): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      setTimeout(async () => {
        try {
          const data = await import(`@/data/${fileName}.json`);
          resolve(data.default as T);
        } catch (error) {
          reject(error);
        }
      }, 10);
    });
  }

  async fetchContent<T>(folderPath: string): Promise<T[]> {
    const absoluteFolderPath = path.resolve(process.cwd(), `src/data/${folderPath}`);
    const metadataFiles = fs.readdirSync(absoluteFolderPath, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
      .map((entry) => entry.name)
      .sort((left, right) => left.localeCompare(right));
    const data: T[] = [];

    for (const file of metadataFiles) {
      const jsonFilePath = path.join(absoluteFolderPath, file);
      const htmlFilePath = jsonFilePath.replace(/\.json$/, '.html');

      if (!fs.existsSync(htmlFilePath)) {
        throw new Error(`Missing companion HTML file for content metadata: ${jsonFilePath}`);
      }

      try {
        const fileContent = JSON.parse(fs.readFileSync(jsonFilePath, 'utf-8'));
        fileContent.content = fs.readFileSync(htmlFilePath, 'utf-8');
        data.push(fileContent as T);
      } catch (error) {
        throw new Error(`Failed to load content metadata: ${jsonFilePath}`, { cause: error });
      }
    }

    return data;
  }
}
