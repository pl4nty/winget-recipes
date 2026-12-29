export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Pratyay360',
		repo: 'forgit',
	},
	urls: [
		'https://github.com/Pratyay360/forgit/releases/download/{version}/forgit_Windows_x86_64.zip',
		'https://github.com/Pratyay360/forgit/releases/download/{version}/forgit_Windows_arm64.zip',
		'https://github.com/Pratyay360/forgit/releases/download/{version}/forgit_Windows_i386.zip',
	],
});
