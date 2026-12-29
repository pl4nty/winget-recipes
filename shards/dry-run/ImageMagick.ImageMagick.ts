export default defineShard({
	strategy: 'github-release',
	version: ({ github }) => Anthelion.match(github.rawTag, /^([\d.]+)-(\d+)$/).groups.join('.'),
	github: {
		owner: 'ImageMagick',
		repo: 'ImageMagick',
		method: 'api-latest',
		assetRegex:
			/^(?:ImageMagick-[\d.]+-\d+-Q16-HDRI-arm64-dll\.exe|ImageMagick-[\d.]+-\d+-Q16-HDRI-x64-dll\.exe|ImageMagick-[\d.]+-\d+-Q16-HDRI-x86-dll\.exe)$/i,
	},
});
