function dnClient(file: string) {
	return defineShard({
		strategy: 'json',
		json: {
			url: 'https://api.defined.net/v1/downloads',
			path: 'data.versionInfo.latest.dnclient',
		},
		urls: [
			`https://dl.defined.net/stable/binaries/dnclient/v{version}/windows/amd64/DNClient-${file}.msi`,
			`https://dl.defined.net/stable/binaries/dnclient/v{version}/windows/arm64/DNClient-${file}.msi`,
		],
	});
}

export default {
	'DefinedNet.DNClient.Desktop': dnClient('Desktop'),
	'DefinedNet.DNClient.Server': dnClient('Server'),
};
