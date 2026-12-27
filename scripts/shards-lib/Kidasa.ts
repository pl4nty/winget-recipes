const summaryInformation = Buffer.from('e0859ff2f94f6810ab9108002b27b3d9', 'hex');
const createTime = 12;
const windowsEpoch = 11_644_473_600_000;

// Milestones shows its version as 025.<build date>, but the MSI only says <edition>.000.00000.
// The build date is the creation time in the MSI summary information.
export const milestones = (edition: string) => {
	const url = `https://kidasa.com/download/Milestones-Professional-${edition}.msi`;

	return defineShard({
		strategy: async () => {
			const response = await fetch(url, { headers: { range: 'bytes=0-65535' } });
			if (response.status !== 206)
				throw new Error(`Expected a partial MSI, got ${response.status}`);
			const msi = Buffer.from(await response.arrayBuffer());
			const id = msi.indexOf(summaryInformation);
			if (id === -1) throw new Error('No summary information in the first 64 KB of the MSI');
			const section = id - 28 + msi.readUInt32LE(id + 16);
			const properties = Array.from({ length: msi.readUInt32LE(section + 4) }, (_, i) => [
				msi.readUInt32LE(section + 8 + i * 8),
				msi.readUInt32LE(section + 12 + i * 8),
			]);
			const offset = properties.find(([property]) => property === createTime)?.[1];
			if (!offset) throw new Error('No creation time in the MSI');
			const created = new Date(
				Number(msi.readBigUInt64LE(section + offset + 4) / 10_000n) - windowsEpoch,
			);

			return { version: `025.${created.toISOString().slice(0, 10).replaceAll('-', '.')}` };
		},
		urls: [url],
	});
};
