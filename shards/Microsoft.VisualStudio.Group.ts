function visualStudio(major: string, channel: string, edition: string) {
	return defineShard({
		strategy: async () => {
			const { info } = await fetch(`https://aka.ms/vs/${major}/${channel}/channel`).then(
				(response) => response.json(),
			);
			const { url } = await fetch(`https://aka.ms/vs/${major}/${channel}/vs_${edition}.exe`, {
				method: 'HEAD',
			});

			return { version: info.productDisplayVersion, data: { url } };
		},
		urls: ({ data: { url } }) => [{ url: url, overrides: { Architecture: 'x64' } }],
	});
}

function insiders(edition: string) {
	return defineShard({
		strategy: async () => {
			const { info } = await fetch('https://aka.ms/vs/18/insiders/channel').then((response) =>
				response.json(),
			);
			const { url } = await fetch(`https://aka.ms/vs/18/insiders/vs_${edition}.exe`, {
				method: 'HEAD',
			});

			return { version: info.buildVersion, data: { url } };
		},
		urls: ({ data: { url } }) => [{ url: url, overrides: { Architecture: 'x64' } }],
	});
}

export default {
	'Microsoft.VisualStudio.2017.BuildTools': visualStudio('15', 'release', 'BuildTools'),
	'Microsoft.VisualStudio.2017.Enterprise': visualStudio('15', 'release', 'Enterprise'),
	'Microsoft.VisualStudio.2019.BuildTools': visualStudio('16', 'release', 'BuildTools'),
	'Microsoft.VisualStudio.2019.Enterprise': visualStudio('16', 'release', 'Enterprise'),
	'Microsoft.VisualStudio.2019.Professional': visualStudio('16', 'release', 'Professional'),
	'Microsoft.VisualStudio.2022.BuildTools': visualStudio('17', 'release', 'BuildTools'),
	'Microsoft.VisualStudio.2022.Community': visualStudio('17', 'release', 'Community'),
	'Microsoft.VisualStudio.2022.Enterprise': visualStudio('17', 'release', 'Enterprise'),
	'Microsoft.VisualStudio.2022.Professional': visualStudio('17', 'release', 'Professional'),
	'Microsoft.VisualStudio.BuildTools': visualStudio('18', 'stable', 'BuildTools'),
	'Microsoft.VisualStudio.Community.Insiders': insiders('Community'),
	'Microsoft.VisualStudio.Enterprise.Insiders': insiders('Enterprise'),
};
