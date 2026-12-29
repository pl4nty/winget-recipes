const RELEASES = 'https://downloads.activestate.com/Komodo/releases/';

// The releases index links one folder per version; the MSI inside carries a build number that is not in the folder name.
function komodo(edition: 'Edit' | 'IDE') {
	return defineShard({
		strategy: async () => {
			const index = await fetch(RELEASES).then((response) => response.text());
			const versions = [...index.matchAll(/releases\/(\d+(?:\.\d+)+)\/index\.html/g)].map(
				([, version]) => version!,
			);
			const version = versions.sort(Anthelion.compareVersions).at(-1);
			if (!version) throw new Error('No Komodo release found');
			const folder = await fetch(`${RELEASES}${version}/`).then((response) => response.text());
			const {
				captures: { file },
			} = Anthelion.match(
				folder,
				new RegExp(`/(?<file>Komodo-${edition}-${version.replaceAll('.', '\\.')}-\\d+\\.msi)"`),
				`No Komodo ${edition} ${version} MSI found`,
			);

			return { version, data: { file } };
		},
		urls: ({ version, data: { file } }) => [`${RELEASES}${version}/${file}`],
	});
}

export default {
	'ActiveState.KomodoEdit': komodo('Edit'),
	'ActiveState.KomodoIDE': komodo('IDE'),
};
