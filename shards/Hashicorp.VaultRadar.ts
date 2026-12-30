export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://releases.hashicorp.com/vault-radar/',
		regex: /"\/vault-radar\/(\d+(?:\.\d+)+)\//i,
	},
	urls: ['arm64', 'amd64'].map(
		(arch) =>
			`https://releases.hashicorp.com/vault-radar/{version}/vault-radar_{version}_windows_${arch}.zip`,
	),
});
