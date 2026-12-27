export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://podcastsoundboard.com/api/v1/windows-versions',
		regex:
			/"betaVersions"\s*:\s*\[\s*\{\s*"Key"\s*:\s*"beta\/PodcastSoundboard x64 Setup v(?<version>\d+(?:\.\d+)+)-build(?<build>\d+)-win\.exe\.zip"/i,
	},
	urls: [
		'https://podcast-soundboard-releases.s3.us-west-2.amazonaws.com/beta/PodcastSoundboard%20x64%20Setup%20v{version}-build{captures.build}-win.exe.zip',
	],
});
