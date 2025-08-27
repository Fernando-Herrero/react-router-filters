import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { db } from "../../db";

export const ProductsPage = () => {
	let products = db.products;
	const categories = db.categories;
	const navigate = useNavigate();

	const [queryParams] = useSearchParams();
	console.log("queryParams", queryParams);
	const queryParamsObj = Object.fromEntries([...queryParams]);
	console.log("queryParamsObj", queryParamsObj);

	if (queryParamsObj?.categoryId) {
		products = products.filter((product) => product.categoryId == queryParamsObj.categoryId);
	}

	if (queryParamsObj?.rating) {
		products = products.filter((product) => product.rating == queryParamsObj.rating);
	}

	if (queryParamsObj?.minPrice) {
		products = products.filter((product) => product.price >= queryParamsObj.minPrice);
	}

	if (queryParamsObj?.maxPrice) {
		products = products.filter((product) => product.price <= queryParamsObj.maxPrice);
	}

	const updateRating = (rating) => {
		if (rating === "" || rating === null) {
			navigate("/products");
		} else {
			navigate(`/products?rating=${rating}`);
		}
	};

	// const updatePrice = (type, price) => {
	// 	if (price === "" || price === null) {
	// 		navigate("/products");
	// 	} else {
	// 		navigate(`/products?${type}=${price}`);
	// 	}
	// };
	const updatePrice = (type, price) => {
		const params = new URLSearchParams(window.location.search); //convierte el string del parametro a un objeto facil de manipular

		if (price === "" || price === null) {
			params.delete(type);
		} else {
			params.set(type, price);
		}
		const queryString = params.toString(); //volvemos a pasarlo a un string
		navigate(`/products${queryString ? `?${queryString}` : ""} `);
	};

	const clearFilters = () => {
		navigate("/products");
	};

	return (
		<div>
			<div>
				<div
					style={{
						display: "flex",
						justifyContent: "space-between",
						gap: "4px",
					}}
				>
					<div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)" }}>
						<Link className="nav-item" to="/products">
							Todos los productos
						</Link>
						{categories.map((category) => (
							<Link key={category.id} className="nav-item" to={`/products?categoryId=${category.id}`}>
								{category.name}
							</Link>
						))}
					</div>

					<div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
						<p style={{ margin: "0" }}>Select rating:</p>
						<select
							style={{ width: "fit-content" }}
							value={queryParamsObj.rating || ""}
							onChange={(event) => updateRating(event.target.value)}
						>
							<option value="">--Select rating--</option>
							<option value="1">⭐️ o mas</option>
							<option value="2">⭐️⭐️ o mas</option>
							<option value="3">⭐️⭐️⭐️ o mas</option>
							<option value="4">⭐️⭐️⭐️⭐️ o mas</option>
							<option value="5">⭐️⭐️⭐️⭐️⭐️ o mas</option>
						</select>
					</div>

					<div style={{ display: "flex", flexDirection: "column", gap: "4px", width: "250px" }}>
						<label style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
							Min price:
							<input
								type="number"
								placeholder="0"
								value={queryParamsObj.minPrice || ""}
								onChange={(event) => updatePrice("minPrice", event.target.value)}
							/>
						</label>
						<label style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
							Max price:
							<input
								type="number"
								placeholder="0"
								value={queryParamsObj.maxPrice || ""}
								onChange={(event) => updatePrice("maxPrice", event.target.value)}
							/>
						</label>
					</div>
				</div>

				<button
					style={{ backgroundColor: "red", border: "none" }}
					onMouseEnter={(event) => (event.target.style.backgroundColor = "#c82333")}
					onMouseLeave={(event) => (event.target.style.backgroundColor = "red")}
					onClick={clearFilters}
				>
					Clear all filters
				</button>
			</div>

			<div
				className="grid"
				style={{
					display: "grid",
					gap: 24,
					padding: 24,
					justifyContent: "center",
					alignItems: "center",
					gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
				}}
			>
				{products.map((product) => (
					<article
						key={product.id}
						className="card"
						style={{
							padding: "0px 0px 16px 0px",
							overflow: "hidden",
							backgroundColor: "#f5f5f520",
							width: 400,
							borderRadius: 8,
							boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
							display: "grid",
							gap: 16,
						}}
					>
						{/* Imagen de fondo del producto, aunq son fake de lorem picsum */}
						<div
							style={{
								height: 120,
								display: "grid",
								placeItems: "center",
								backgroundImage: `url(${product.image})`,
								backgroundSize: "auto",
								backgroundPosition: "center",
								color: "#fff",
								fontWeight: "bold",
								fontSize: 18,
								borderBottom: "1px solid #1e2753",
							}}
						></div>

						<div style={{ display: "grid", textAlign: "center", gap: 8 }}>
							<h3 style={{ margin: 0 }}>{product.name}</h3>
							<div style={{ color: "#a9b6ff", fontSize: 12 }}>SKU: {product.sku}</div>
							<div style={{ fontWeight: 700 }}>{product.price}</div>

							<div style={{ display: "flex", justifyContent: "center", marginTop: 12 }}>
								<Link className="btn link" to={`/products/${product.id}`}>
									Ver detalle
								</Link>
							</div>
						</div>
					</article>
				))}
			</div>
		</div>
	);
};
