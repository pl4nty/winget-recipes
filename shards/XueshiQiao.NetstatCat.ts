export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'XueshiQiao',
		repo: 'netstat-cat',
		method: 'api-sort',
		assetRegex:
			/^Netstat\.Cat_.*_(x64_en-US\.msi|x64-setup\.exe|arm64_en-US\.msi|arm64-setup\.exe)$/i,
	},
});
