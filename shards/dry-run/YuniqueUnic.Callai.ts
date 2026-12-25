export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'YuniqueUnic',
		repo: 'callai',
	},
	urls: [
		'https://github.com/YuniqueUnic/callai/releases/download/v{version}/callai_{version}_x64_en-US.msi',
	],
});
