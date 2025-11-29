import { cacheLife } from "next/cache";
import Link from "next/link";
import { connection } from "next/server";
import React from "react";

const InnerStatic = async () => {
	"use cache";

	// await new Promise((resolve) => setTimeout(resolve, 20000));

	// cacheLife("seconds");
	cacheLife({
		stale: 60,
		revalidate: 120,
		// expire: 10,
	});
	// await connection();
	const response = await fetch("https://randomuser.me/api/");

	const data = await response.json();

	const name = data.results[0].name.first;
	return (
		<div>
			<h1>{name}</h1>

			<hr />
			<hr />
			<hr />
			<hr />

			{new Date().toLocaleTimeString()}

			<h1>
				<Link href="/about">Go to about</Link>
			</h1>
		</div>
	);
};

export default InnerStatic;
