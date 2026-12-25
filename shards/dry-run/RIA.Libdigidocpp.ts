export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-eid',
		repo: 'libdigidocpp',
	},
	urls: [
		'https://github.com/open-eid/libdigidocpp/releases/download/v{version}/libdigidocpp-{version}.8454.x86.msi',
		'https://github.com/open-eid/libdigidocpp/releases/download/v{version}/libdigidocpp-{version}.8454.x64.msi',
		'https://github.com/open-eid/libdigidocpp/releases/download/v{version}/libdigidocpp-{version}.8454.arm64.msi',
	],
});
