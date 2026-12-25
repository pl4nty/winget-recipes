export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cerberauth',
		repo: 'openapi-oathkeeper',
	},
	urls: [
		'https://github.com/cerberauth/openapi-oathkeeper/releases/download/v{version}/openapi-oathkeeper_Windows_x86_64.zip',
		'https://github.com/cerberauth/openapi-oathkeeper/releases/download/v{version}/openapi-oathkeeper_Windows_i386.zip',
	],
});
