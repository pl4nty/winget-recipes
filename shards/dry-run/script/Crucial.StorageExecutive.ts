import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';
import { link } from '../lib/fetch.ts';

// cse_12-11-112026-00.zip holds StorageExecutive-12.11.112026.00-windows-64bit-Setup.exe.
export default defineShard(async () => {
	const url = await link('https://www.crucial.com/support/storage-executive.html', /\/cse_\d+(?:-\d+){3}\.zip/);
	const {
		groups: [version],
	} = match(url, /cse_([\d-]+)\.zip/);
	return { version: version.replaceAll('-', '.'), urls: () => [{ url, nestedInstallerMatches: ['StorageExecutive-'] }] };
});
