type Release = { version: string; is_prerelease: boolean; url_changelog?: string };

// HashiCorp's release API lists every Terraform build newest first; each Id tracks one prerelease channel (-betaN or -rcN).
const terraform = (channel: 'beta' | 'rc') =>
	defineShard({
		strategy: async () => {
			const response = await fetch(
				'https://api.releases.hashicorp.com/v1/releases/terraform?limit=20',
			);
			if (!response.ok) throw new Error(`HashiCorp releases API returned HTTP ${response.status}`);
			const releases = (await response.json()) as Release[];
			const regex = new RegExp(`^\\d+\\.\\d+\\.\\d+-${channel}\\d+$`);
			const release = releases.find((r) => r.is_prerelease && regex.test(r.version));
			if (!release) throw new Error(`No Terraform ${channel} release in the latest 20 releases`);

			return { version: release.version, data: { release } };
		},
		urls: ['386', 'amd64'].map(
			(arch) =>
				`https://releases.hashicorp.com/terraform/{version}/terraform_{version}_windows_${arch}.zip`,
		),
		releaseNotes: ({ data: { release } }) =>
			release.url_changelog ? { releaseNotesUrl: release.url_changelog } : {},
	});

export default {
	'Hashicorp.Terraform.Beta': terraform('beta'),
	'Hashicorp.Terraform.RC': terraform('rc'),
};
