// Altova publishes no build number: the MSI version (2025.02.00.07) is only inside the setup, whose
// PE version (27.2.0.7) holds the same release, service pack and build. Read it with range requests.
async function setupVersion(url: string) {
	const read = async (offset: number, length: number) => {
		const response = await fetch(url, {
			headers: { Range: `bytes=${offset}-${offset + length - 1}` },
		});
		if (response.status !== 206)
			throw new Error(`${url} answered ${response.status} to a range request`);
		return new DataView(await response.arrayBuffer());
	};
	const header = await read(0, 4096);
	const pe = header.getUint32(0x3c, true);
	const table = pe + 24 + header.getUint16(pe + 20, true);
	const sections = Array.from({ length: header.getUint16(pe + 6, true) }, (_, i) => table + 40 * i);
	const offset = (rva: number) => {
		const section = sections.find(
			(s) =>
				rva >= header.getUint32(s + 12, true) &&
				rva < header.getUint32(s + 12, true) + header.getUint32(s + 16, true),
		);
		if (section === undefined) throw new Error(`RVA ${rva} is outside the sections of ${url}`);
		return header.getUint32(section + 20, true) + rva - header.getUint32(section + 12, true);
	};
	const resources = header.getUint32(
		pe + 24 + (header.getUint16(pe + 24, true) === 0x10b ? 96 : 112) + 16,
		true,
	);
	const directory = await read(offset(resources), 65536);
	// Resource directory: type RT_VERSION (16), then its first name and first language.
	const entry = (at: number, id?: number) => {
		const count = directory.getUint16(at + 12, true) + directory.getUint16(at + 14, true);
		for (let i = 0; i < count; i++)
			if (id === undefined || directory.getUint32(at + 16 + 8 * i, true) === id)
				return directory.getUint32(at + 20 + 8 * i, true) & 0x7fffffff;
		throw new Error(`${url} has no version resource`);
	};
	const data = entry(entry(entry(0, 16)));
	const info = await read(
		offset(directory.getUint32(data, true)),
		directory.getUint32(data + 4, true),
	);
	for (let at = 0; at + 52 <= info.byteLength; at += 4)
		if (info.getUint32(at, true) === 0xfeef04bd) {
			const [ms, ls] = [info.getUint32(at + 16, true), info.getUint32(at + 20, true)];
			return [ms >>> 16, ms & 0xffff, ls >>> 16, ls & 0xffff];
		}
	throw new Error(`${url} has no fixed file info`);
}

export default defineShard({
	strategy: async () => {
		// The archive list on the download page names each release, newest first (2025r2, 2025, ...).
		const page = await fetch('https://www.altova.com/authentic/download').then((response) =>
			response.text(),
		);
		const release =
			/<option value="(?<release>(?<year>2025)(?:r(?<r>\d+))?(?:sp(?<sp>\d+))?)">/i.exec(page);
		if (!release?.groups) throw new Error('No 2025 release in the download archive');
		const {
			release: tag,
			year,
			r,
			sp,
		} = release.groups as { release: string; year: string; r?: string; sp?: string };
		const base = `https://cdn.sw.altova.com/v${tag}`;
		const name = `AuthenticIntegrationPackage${tag.replace('r', 'rel')}`;
		const urls = [
			['en', ''],
			['de', '_DE'],
			['es', '_ES'],
			['fr', '_FR'],
			['jp', '_JP'],
		].flatMap(([dir, suffix]) =>
			['', '_x64'].map((arch) => `${base}/${dir}/${name}${arch}${suffix}.exe`),
		);
		const [, minor, build, revision] = await setupVersion(urls[0]!);
		// As in the MSI version, a zero last part is left out: 26.2.1.0 is 2024.02.01.
		const version = [Number(year), minor, build, ...(revision ? [revision] : [])]
			.map((part) => String(part).padStart(2, '0'))
			.join('.');

		return { version, data: { urls } };
	},
	urls: ({ data: { urls } }) => urls,
	releaseNotes: { releaseNotesUrl: 'https://www.altova.com/support/release-notes' },
});
