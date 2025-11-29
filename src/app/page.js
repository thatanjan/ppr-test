import Image from "next/image";
import styles from "./page.module.css";
import Static from "./components/Static";
import { Suspense } from "react";
import { cookies } from "next/headers";

const name = "Anjan";
console.log("my name is ");

export default async function Home({ searchParams }) {
	// "use cache";
	// const params = await searchParams;
	// const filter = params.filter;
	// console.log();
	// await cookies();
	// "use cache";
	return (
		<div className={styles.page}>
			{/* {name} */}
			{}
			<Suspense>
				<Static searchParams={searchParams.then((search) => search.filter)} />
			</Suspense>

			<h1>Home</h1>

			<button onClick={() => cookies().set("name", "Anjan")}>Set Name</button>
			{/* Create footer with 3 columns */}
		</div>
	);
}
