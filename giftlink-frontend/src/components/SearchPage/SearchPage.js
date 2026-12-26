import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './SearchPage.css';
import { urlConfig } from '../../config';

function SearchPage() {

    //Task 1: Define state variables for the search query, age range, and search results.
    const [searchQuery, setSearchQuery] = useState('');
    const [ageRange, setAgeRange] = useState(6);
    const [searchResults, setSearchResults] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedCondition, setSelectedCondition] = useState('');

    const categories = ['Living', 'Bedroom', 'Bathroom', 'Kitchen', 'Office'];
    const conditions = ['New', 'Like New', 'Older'];

    useEffect(() => {
        // fetch all products
        const fetchProducts = async () => {
            try {
                let url = `${urlConfig.backendUrl}/api/gifts`;
                console.log(url);
                const response = await fetch(url);
                if (!response.ok) {
                    //something went wrong
                    throw new Error(`HTTP error; ${response.status}`);
                }
                const data = await response.json();
                setSearchResults(data);
            } catch (error) {
                console.log('Fetch error: ' + error.message);
            }
        };

        fetchProducts();
    }, []);

    // Task 2. Fetch search results from the API based on user inputs.
    const handleSearch = async () => {
        const baseUrl = `${urlConfig.backendUrl}/api/search?`;
        const queryParams = new URLSearchParams({
            name: searchQuery,
            age_years: ageRange,
            category: selectedCategory,
            condition: selectedCondition
        }).toString();

        try {
            const response = await fetch(`${baseUrl}${queryParams}`);
            if (!response.ok) {
                throw new Error('Search failed');
            }
            const data = await response.json();
            setSearchResults(data);
        } catch (error) {
            console.log('Fetch error: ' + error.message);
        }
    };

    const navigate = useNavigate();

    const goToDetailsPage = (productId) => {
        // Task 6. Enable navigation to the details page of a selected gift.
        navigate(`/app/product/${productId}`);
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="filter-section mb-3 p-3 border rounded">
                        <h5>Filters</h5>
                        <div className="d-flex flex-column">
                            {/* Task 3: Dynamically generate category and condition dropdown options.*/}
                            <label htmlFor="categorySelect" className="form-label">Category</label>
                            <select
                                id="categorySelect"
                                className="form-control mb-2 dropdown-filter"
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                            >
                                <option value="">All</option>
                                {categories.map((category) => (
                                    <option key={category} value={category}>{category}</option>
                                ))}
                            </select>

                            <label htmlFor="conditionSelect" className="form-label">Condition</label>
                            <select
                                id="conditionSelect"
                                className="form-control mb-2 dropdown-filter"
                                value={selectedCondition}
                                onChange={(e) => setSelectedCondition(e.target.value)}
                            >
                                <option value="">All</option>
                                {conditions.map((condition) => (
                                    <option key={condition} value={condition}>{condition}</option>
                                ))}
                            </select>

                            {/* Task 4: Implement an age range slider and display the selected value. */}
                            <label htmlFor="ageRange" className="form-label">
                                Less than {ageRange} years
                            </label>
                            <input
                                type="range"
                                className="form-range age-range-slider"
                                id="ageRange"
                                min="1"
                                max="10"
                                value={ageRange}
                                onChange={(e) => setAgeRange(e.target.value)}
                            />
                        </div>
                    </div>
                    {/* Task 7: Add text input field for search criteria*/}
                    <div className="search-box mb-3">
                        <input
                            type="text"
                            className="form-control search-input"
                            placeholder="Search for gifts..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* Task 8: Implement search button with onClick event to trigger search:*/}
                    <button className="btn btn-primary search-button mb-3 w-100" onClick={handleSearch}>
                        Search
                    </button>

                    {/*Task 5: Display search results and handle empty results with a message. */}
                    <div className="search-results mt-4">
                        {searchResults.length > 0 ? (
                            searchResults.map((product) => (
                                <div key={product.id} className="card search-results-card mb-3">
                                    <div className="row g-0">
                                        <div className="col-md-4">
                                            {product.image ? (
                                                <img
                                                    src={product.image}
                                                    className="img-fluid rounded-start search-card-img"
                                                    alt={product.name}
                                                />
                                            ) : (
                                                <div className="no-image-available-search">No Image Available</div>
                                            )}
                                        </div>
                                        <div className="col-md-8">
                                            <div className="card-body">
                                                <h5 className="card-title">{product.name}</h5>
                                                <p className="card-text">{product.description}</p>
                                                <p className="card-text">
                                                    <small className="text-muted">
                                                        Category: {product.category} | Condition: {product.condition} | Age: {product.age_years} years
                                                    </small>
                                                </p>
                                                <button
                                                    onClick={() => goToDetailsPage(product.id)}
                                                    className="btn btn-primary"
                                                >
                                                    View Details
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="alert alert-info no-products-alert" role="alert">
                                No products found. Please try different search criteria.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SearchPage;
