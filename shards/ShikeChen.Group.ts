function shikeChen(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ShikeChen-MS',
			repo: 'JwtDecoder_local_cli',
		},
		urls: [
			`https://github.com/ShikeChen-MS/JwtDecoder_local_cli/releases/download/v{version}/${file}-{version}-win-x64.exe`,
			`https://github.com/ShikeChen-MS/JwtDecoder_local_cli/releases/download/v{version}/${file}-{version}-win-arm64.exe`,
		],
	});
}

export default {
	'ShikeChen.JwksFetch': shikeChen('jwksfetch'),
	'ShikeChen.JwtDecoder': shikeChen('jwtdecode'),
};
