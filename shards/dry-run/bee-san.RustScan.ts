export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bee-san',
		repo: 'RustScan',
	},
	urls: [
		'https://github.com/bee-san/RustScan/releases/download/{version}/x86-windows-rustscan.exe.zip',
		'https://github.com/bee-san/RustScan/releases/download/{version}/x86_64-windows-rustscan.exe.zip',
	],
});
