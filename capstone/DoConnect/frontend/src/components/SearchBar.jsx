function SearchBar(props) {

    return (

        <div>

            <input

                type="text"

                placeholder="Search Questions..."

                value={props.searchText}

                onChange={(e) =>

                    props.setSearchText(

                        e.target.value

                    )

                }

                style={{

                    width: "100%",

                    padding: "15px",

                    border: "2px solid #ddd",

                    borderRadius: "8px",

                    fontSize: "18px",

                    outline: "none",

                    boxSizing: "border-box"

                }}

            />

        </div>

    );

}

export default SearchBar;