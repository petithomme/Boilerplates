class HelloController < ApplicationController
  def index
    render json: { message: "Hello, world!" }
  end

  def health
    render json: { status: "ok" }
  end
end
