export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TamKungZ',
		repo: 'ImageMergePy',
	},
	urls: [
		'https://github.com/TamKungZ/ImageMergePy/releases/download/v{version}/ImageMerge-windows-x64.msi',
	],
});
