export default defineShard({
	strategy: 'json',
	version: {
		source: 'product',
	},
	json: {
		url: 'https://raw.githubusercontent.com/microsoft/WSL/master/distributions/DistributionInfo.json',
		path: 'Distributions.0.Amd64PackageUrl',
	},
	urls: ['Distributions.0.Amd64PackageUrl', 'Distributions.0.Arm64PackageUrl'],
});
