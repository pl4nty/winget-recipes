export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huynhsontung',
		repo: 'Screenbox',
	},
	urls: [
		'https://github.com/huynhsontung/Screenbox/releases/download/v{version}/Screenbox_{version}.0_neutral.msixbundle',
	],
});
