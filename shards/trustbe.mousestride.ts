export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'trustbe',
		repo: 'MouseStride',
	},
	urls: [
		'https://github.com/trustbe/MouseStride/releases/download/v{version}/mousestride-{version}-x86_64.msi',
	],
});
