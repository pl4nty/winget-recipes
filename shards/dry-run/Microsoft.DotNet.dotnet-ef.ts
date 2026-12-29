export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://globalcdn.nuget.org/packages/dotnet-ef.10.0.7.nupkg'],
});
