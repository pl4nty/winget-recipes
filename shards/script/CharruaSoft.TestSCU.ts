import { defineShard } from 'anthelion';
import { komac } from 'anthelion/config';
import ky from 'ky';

const installer = {
	url: 'https://www.charruasoft.com/products/downloads/testscu.zip',
	nestedInstallerMatches: ['TestSCU.exe'],
};

export default defineShard(async () => {
	// The URL has no version and the server sends no ETag, so the size is the state.
	const state = (await ky.head(installer.url)).headers.get('content-length');
	if (!state) throw new Error('No Content-Length header found');

	const analysis = await komac.analyzeInstaller(installer);
	const product = analysis.versions.product ?? analysis.installers[0]?.versions.product;
	if (!product) throw new Error('No product version found in TestSCU.exe');

	return {
		// winget-pkgs writes the product version 1.0.0.0 as 1.0.
		version: product.replace(/(?<=^\d+\.\d+)(?:\.0)+$/, ''),
		urls: () => [installer],
		releaseNotes: { releaseNotesUrl: 'https://www.charruasoft.com/' },
		state,
		replace: true,
	};
});
