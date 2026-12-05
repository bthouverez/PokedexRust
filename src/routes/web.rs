use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;
use laravel::routing::resource;

use crate::http::handlers::{trainers, welcome};

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);

    resource!(trainers);

    route
        .fallback(async || laravel::abort(404))
        .without_middleware::<PreventRequestForgery>();
}
