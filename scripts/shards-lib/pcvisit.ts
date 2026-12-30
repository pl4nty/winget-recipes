// pcvisit answers HEAD requests without a redirect, so read the redirect of a GET request.
export async function pcvisit(role: string, name: string) {
	const response = await fetch(
		`https://fast-update.pcvisit.de/v1/hosted/nacl/parametrized?productrole=${role}&destname=${name}&mode=release&os=osWin32`,
		{ redirect: 'manual' },
	);
	const url = response.headers.get('location')!;
	const { versions } = await Anthelion.komac.analyzeInstaller({ url });
	return { version: versions.product!, data: { url } };
}
