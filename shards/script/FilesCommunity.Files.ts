import { defineShard } from 'anthelion';
import { appinstaller } from 'anthelion/strategies';

export default defineShard(async () => {
	const { version, urls } = await appinstaller({
		url: 'https://cdn.files.community/files/stable/Files.Package.appinstaller',
	});

	return {
		// The package version always has four parts; winget-pkgs uses the three-part release version.
		version: version.replace(/\.0$/, ''),
		urls: () => urls,
		releaseNotes: { releaseNotesUrl: 'https://github.com/files-community/Files/releases' },
	};
});
