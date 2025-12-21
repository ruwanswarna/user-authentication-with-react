import {
	Outlet,
	useLoaderData,
	useNavigation,
	useSubmit,
} from "react-router-dom";
import { useEffect } from "react";

import MainNavigation from "../components/MainNavigation";
import { getAuthToken, getTokenDuration } from "../util/auth";

function RootLayout() {
	// const navigation = useNavigation();
	const token = useLoaderData();
	const submit = useSubmit();
	const tokenDuration = getTokenDuration();
	useEffect(() => {
		if (!token ) {
			return null;
		}
    if(token === "EXPIRED"){
      submit(null, {action: '/logout', method:'post'});
      return;
    }
		setTimeout(() => {
			submit(null, { method: "post", action: "/logout" });
		}, tokenDuration);
	}, [token, submit]);

	return (
		<>
			<MainNavigation />
			<main>
				{/* {navigation.state === 'loading' && <p>Loading...</p>} */}
				<Outlet />
			</main>
		</>
	);
}

export default RootLayout;
