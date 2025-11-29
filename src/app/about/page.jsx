import Link from "next/link";
import React from "react";

const page = async () => {
	return (
		<div>
			<h1>
				<Link href="/">Go to Home</Link>
			</h1>
		</div>
	);
};

export default page;
