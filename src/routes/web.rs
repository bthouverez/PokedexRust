use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;
use laravel::routing::resource;

use crate::http::handlers::{catch_them_all, memory, pokedex, pokemons, trainers, whos_that_pokemon};

pub fn routes(route: &mut Router) {
    route.redirect("/", "/pokemons");

    resource!(trainers);
    resource!(pokemons);
    resource!(pokedex::{index, show});
    resource!(whos_that_pokemon::{index});
    resource!(catch_them_all::{index});
    resource!(memory::{index});

    route
        .fallback(async || laravel::abort(404))
        .without_middleware::<PreventRequestForgery>();
}
