export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(github.rawTag, /^v([\d.]+?)\.windows\.(\d+)$/).groups.join('.'),
	github: {
		owner: 'git-for-windows',
		repo: 'git',
		method: 'api-latest',
		assetRegex: /^(?:Git-[\d.]+-64-bit\.exe|Git-[\d.]+-arm64\.exe)$/i,
	},
});
