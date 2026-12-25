export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://www.e2esoft.com/download/ivcam-x86',
			'https://www.e2esoft.com/download/ivcam-x64',
		],
		regex:
			/\/e2eSoft\/products\/releases\/download\/(?<tag>v[\d.]+)\/iVCam_x(?:86|64)_v(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://github.com/e2eSoft/products/releases/download/{captures.tag}/iVCam_x86_v{version}.exe',
		'https://github.com/e2eSoft/products/releases/download/{captures.tag}/iVCam_x64_v{version}.exe',
	],
	releaseNotes: {
		source: 'github',
		owner: 'e2eSoft',
		repo: 'products',
		tag: '{captures.tag}',
	},
});
