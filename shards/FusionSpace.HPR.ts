export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nrdptel',
		repo: 'fusionspace-eridanus',
	},
	urls: [
		'https://github.com/nrdptel/fusionspace-eridanus/releases/download/v{version}/fusionspace-hpr-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/nrdptel/fusionspace-eridanus/releases/download/v{version}/fusionspace-hpr-{version}-aarch64-pc-windows-msvc.zip',
	],
});
