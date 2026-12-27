export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'javalikescript',
		repo: 'luajls',
		method: 'api-sort',
		assetRegex: /^luajls-5\.4-x86_64-windows.*\.zip$/i,
	},
});
