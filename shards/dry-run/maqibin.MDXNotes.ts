export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'maqi1520',
		repo: 'mdx-notes',
	},
	urls: [
		'https://github.com/maqi1520/mdx-notes/releases/download/v{version}/MDX.Notes_{version}_x64-setup.exe',
		'https://github.com/maqi1520/mdx-notes/releases/download/v{version}/MDX.Notes_{version}_x64_en-US.msi',
	],
});
