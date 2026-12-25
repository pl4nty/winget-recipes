export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.ni.com/en/support/downloads/software-products/download.package-manager.html',
		regex: /NIPackageManager(\d+\.\d+\.\d+)\.exe/i,
	},
	urls: [
		{
			url: 'https://download.ni.com/support/nipkg/products/ni-package-manager/installers/NIPackageManager{version}_online.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
