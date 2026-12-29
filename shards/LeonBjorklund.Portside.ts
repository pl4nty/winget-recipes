export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'leonbjorklund',
		repo: 'portside',
	},
	urls: [
		'https://github.com/leonbjorklund/portside/releases/download/v{version}/Portside-{version}-x64-setup.exe',
	],
});
