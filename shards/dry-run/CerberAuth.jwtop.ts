export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cerberauth',
		repo: 'jwtop',
	},
	urls: [
		'https://github.com/cerberauth/jwtop/releases/download/v{version}/jwtop_Windows_x86_64.zip',
		'https://github.com/cerberauth/jwtop/releases/download/v{version}/jwtop_Windows_i386.zip',
	],
});
