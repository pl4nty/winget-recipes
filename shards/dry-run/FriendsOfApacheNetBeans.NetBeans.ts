export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Friends-of-Apache-NetBeans',
		repo: 'netbeans-installers',
		tagRegex: /^nb/,
	},
	urls: [
		'https://github.com/Friends-of-Apache-NetBeans/netbeans-installers/releases/download/{github.rawTag}/Apache-NetBeans-{version}.exe',
	],
});
