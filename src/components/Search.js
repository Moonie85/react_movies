import './Search.css';
import React from 'react';

class Search extends React.Component
{
    state =
        {
            search: "",
            type: "all"
        }
    handleKey = (event) =>
    {
        if (event.key == 'Enter')
        {
            this.props.searchMovie
                (
                    this.state.search,
                    this.state.type
                );
        }
    }
    handleFilter = (event) =>
    {
        this.setState
            (
                () => ({ type: event.target.dataset.type }),
                () => { this.props.searchMovie(this.state.search, this.state.type); }
            );
    }
    render()
    {
        return (
            <>
                <div className="search">
                    <input type="search"
                        placeholder="Поиск"
                        value={this.state.search}
                        onChange={(e) => this.setState({ search:    e.target.value })}
                        onKeyUp={ this.handleKey }
                        />
                </div>
                <div className="radio">
                    <label><input type="radio" name="category" data-type="all" onChange={this.handleFilter} />All </label>
                    <label><input type="radio" name="category" data-type="movie" onChange={this.handleFilter} />Movies </label>
                    <label><input type="radio" name="category" data-type="series" onChange={this.handleFilter} />Series </label>
                    <label><input type="radio" name="category" data-type="game" onChange={this.handleFilter} />Games </label>
                </div>
            </>
        )
    }
}
export default Search;