import { defineShard } from 'anthelion';

// The build API reports the build number as a JSON number, which JSON shard templates cannot use.
export default defineShard(async () => {
	const build = (await fetch('https://api.dengine.net/1/builds?latest_for=win-x64&type=candidate').then((response) =>
		response.json(),
	)) as { version: string; build_uniqueid: number };
	const file = (arch: string) =>
		`https://files.dengine.net/archive/doomsday_${build.version}-build${build.build_uniqueid}_${arch}.msi`;

	return {
		version: `${build.version}.${build.build_uniqueid}`,
		urls: () => [file('x86'), file('x64')],
	};
});
