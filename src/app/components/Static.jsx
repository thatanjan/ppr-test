import { cookies } from "next/headers";
import { cacheLife } from "next/cache";
import React, { Suspense } from "react";
import InnerStatic from "./InnerStatic";
import { connection } from "next/server";

const Static = async ({ searchParams }) => {
	"use cache";
	// await connection();
	// console.log(await searchParams);
	// await new Promise((resolve) => console.log(resolve()));
	// await new Promise((resolve) => setTimeout(resolve, 500));
	// "use cache";
	// cacheLife("hours");
	// cookies();
	// const date = new Date().toLocaleString();

	// const date = Math.random() * 10;
	return (
		<div>
			{/* {Math.random() * 10} */}
			{/* {searchParams.filter} */}
			{/* <Suspense> */}
			{/* 	<InnerStatic /> */}
			{/* </Suspense> */}
			<hr />
			Bal
			<InnerStatic />
		</div>
	);
};

export default Static;
