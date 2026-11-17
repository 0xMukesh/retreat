module Main exposing (main)

import Browser
import Html exposing (Html, a, div, h1, p, text, time)
import Html.Attributes exposing (class, datetime, href)



-- MAIN


main : Program () Model Msg
main =
    Browser.sandbox
        { init = init
        , update = update
        , view = view
        }



-- INIT


type alias Model =
    {}


init : Model
init =
    {}



-- UPDATE


type Msg
    = NoOp


update : Msg -> Model -> Model
update msg model =
    case msg of
        NoOp ->
            model



-- VIEW


view : Model -> Html msg
view model =
    div []
        [ h1 [ class "post-heading" ] [ text "Winter Programming Retreat" ]
        , p [ class "post-date" ]
            [ text "Published on ", time [ datetime "2026-11-17" ] [ text "17th November 2026" ] ]
        , div [ class "post-content" ] viewContent
        ]


viewContent : List (Html msg)
viewContent =
    [ p [] [ text "We believe that humans are innately curious and have the wonderful ability to create beautiful things as an artifact of going down a rabbit hole out of pure curiosity, if given a sufficient amount of freedom and uninterrupted time to follow their curiosity." ]
    ]
