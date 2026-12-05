use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;
use laravel::routing::resource;

use crate::http::handlers::{pokemons, trainers};

pub fn routes(route: &mut Router) {
    route.redirect("/", "/pokemons");

    resource!(trainers);
    resource!(pokemons);

    route
        .fallback(async || laravel::abort(404))
        .without_middleware::<PreventRequestForgery>();
}
