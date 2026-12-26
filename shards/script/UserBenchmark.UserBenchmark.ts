import { defineShard } from 'anthelion';
import { komac } from 'anthelion/config';
import ky from 'ky';

const installer = {
	url: 'https://www.userbenchmark.com/resources/download/UserBenchmark.zip',
	nestedInstallerMatches: ['UserBenchmark/UserBenchmark.exe'],
};

export default defineShard(async () => {
	const state = (await ky.head(installer.url)).headers.get('etag');
	if (!state) throw new Error('No ETag header found');

	const analysis = await komac.analyzeInstaller(installer);
	const file = analysis.versions.file ?? analysis.installers.find(({ versions }) => versions.file)?.versions.file;
	if (!file) throw new Error('No FileVersion found');

	// The file version is 5.4.0.0, but winget-pkgs uses 5.4
	const version = file.replace(/^(\d+\.\d+(?:\.\d+)*?)(?:\.0)+$/, '$1');

	return { version, urls: () => [installer], state, replace: true };
});
