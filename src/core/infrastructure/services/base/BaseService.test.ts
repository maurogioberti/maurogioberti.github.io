import { BaseService } from "./BaseService";
import fs from 'fs';
import { afterEach, describe, test, expect, jest } from "@jest/globals";

describe("BaseService", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("getInterface should return the interface name by removing 'Impl' suffix from the class name", () => {
    class TestServiceImpl extends BaseService {}
    const result = TestServiceImpl.getInterface();
    const expectedInterfaceName = "TestService";
    expect(result).toBe(expectedInterfaceName);
  });

  test("getInterface should return the same name if 'Impl' suffix is not present", () => {
    class TestService extends BaseService {}
    const result = TestService.getInterface();
    const expectedInterfaceName = "TestService";
    expect(result).toBe(expectedInterfaceName);
  });

  test('fetchContent should count only immediate regular JSON files and attach companion HTML', async () => {
    class TestService extends BaseService {}
    const service = new TestService();
    const entries = [
      { name: '01-post.json', isFile: () => true },
      { name: '01-post.html', isFile: () => true },
      { name: 'drafts.json', isFile: () => false },
      { name: '.notes', isFile: () => true },
    ];
    jest.spyOn(fs, 'readdirSync').mockReturnValue(entries as never);
    jest.spyOn(fs, 'existsSync').mockReturnValue(true);
    jest.spyOn(fs, 'readFileSync').mockImplementation(((filePath: fs.PathOrFileDescriptor) => {
      return filePath.toString().endsWith('.json')
        ? JSON.stringify({ id: '1', title: 'Post' })
        : '<p>Post content</p>';
    }) as never);

    const result = await service.fetchContent<{ id: string; content: string }>('fixture');

    expect(result).toEqual([{ id: '1', title: 'Post', content: '<p>Post content</p>' }]);
    expect(fs.readFileSync).toHaveBeenCalledTimes(2);
  });

  test('fetchContent should report a missing companion HTML file', async () => {
    class TestService extends BaseService {}
    const service = new TestService();
    jest.spyOn(fs, 'readdirSync').mockReturnValue([
      { name: '01-post.json', isFile: () => true },
    ] as never);
    jest.spyOn(fs, 'existsSync').mockReturnValue(false);

    await expect(service.fetchContent('fixture')).rejects.toThrow(
      'Missing companion HTML file for content metadata'
    );
  });
});
