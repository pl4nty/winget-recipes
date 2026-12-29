function devProfile(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'mod-0-dev',
			repo: 'DevProfile',
		},
		urls: [
			`https://github.com/mod-0-dev/DevProfile/releases/download/v{version}/DevProfile-{version}-${file}win-x64.zip`,
			`https://github.com/mod-0-dev/DevProfile/releases/download/v{version}/DevProfile-{version}-${file}win-arm64.zip`,
		],
	});
}

export default {
	'mod-0-dev.DevProfile': devProfile(''),
	'mod-0-dev.DevProfile.CLI': devProfile('cli-'),
};
