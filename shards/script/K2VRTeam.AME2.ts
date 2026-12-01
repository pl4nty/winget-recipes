import { defineShard } from 'anthelion';
import { getReleaseByTag } from 'anthelion/github';

// The vendor reuses one release tag (`ame2-latest`) and puts the build date, the package version, only in the asset name.
export default defineShard(async () => {
	const release = await getReleaseByTag({ owner: 'KinectToVR', repo: 'AME2', tag: 'ame2-latest' });
	const regex = /^AME2-(\d{8})-WINDOWS\.zip$/i;
	const asset = release.assets.find((a) => regex.test(a.name));
	if (!asset) throw new Error('No AME2-<date>-WINDOWS.zip asset on the ame2-latest release');

	return {
		version: regex.exec(asset.name)![1]!,
		urls: () => [asset.browser_download_url],
	};
});
