// Each product's help site has one release notes page for each minor release, which lists the newest patch release first.
const latestRelease = (help: string, regex: RegExp) => async () => {
	const index = await fetch(`${help}index.html`).then((response) => response.text());
	const latest = [...index.matchAll(/href="(Release-(\d+\.\d+)(?:\.x)?\.html)"/g)]
		.sort((a, b) => Anthelion.compareVersions(a[2]!, b[2]!))
		.at(-1);
	if (!latest) throw new Error(`No release notes page found in ${help}`);
	const page = `${help}${latest[1]}`;
	const html = await fetch(page).then((response) => response.text());
	const {
		captures: { version, anchor },
	} = Anthelion.match(html, regex, `No release in ${page}`);

	return { version, data: { notes: anchor ? `${page}#${anchor}` : page } };
};

const connect = (product: string, help: string) =>
	defineShard({
		strategy: latestRelease(
			help,
			/<h2 id="[^"]*">LemonTree\.Connect for [^<]*?(?<version>\d+\.\d+\.\d+)<\/h2>/,
		),
		urls: [
			`https://customers.lieberlieber.com/Downloads/LemonTree/Connect/${product}/LemonTree.Connect.${product}_{version}.zip`,
		],
		releaseNotes: ({ data: { notes } }) => ({ releaseNotesUrl: notes }),
	});

export default {
	'LieberLieber.LemonTree': defineShard({
		strategy: latestRelease(
			'https://help.lieberlieber.com/LemonTree/',
			/href="#(?<anchor>lemontree-\d+)" class="md-nav__link">\s*LemonTree (?<version>\d+\.\d+\.\d+)\s*</,
		),
		urls: [
			'https://customers.lieberlieber.com/Downloads/LemonTree/LemonTree.Desktop.Windows_{version}.zip',
		],
		releaseNotes: ({ data: { notes } }) => ({ releaseNotesUrl: notes }),
	}),
	'LieberLieber.LemonTree.Connect.Codebeamer': connect(
		'Codebeamer',
		'https://help.lieberlieber.com/codebeamer/',
	),
	'LieberLieber.LemonTree.Connect.Jama': connect('Jama', 'https://help.lieberlieber.com/jama/'),
};
