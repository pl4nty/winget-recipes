export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SuperDaniel-cn',
		repo: 'BeanDesk',
	},
	urls: [
		'https://github.com/SuperDaniel-cn/BeanDesk/releases/download/v{version}/BeanDesk_{version}_x64-setup.exe',
	],
});
